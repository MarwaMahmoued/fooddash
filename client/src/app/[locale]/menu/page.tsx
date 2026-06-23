'use client';

import { Suspense, useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { MealCard } from '@/components/menu/MealCard';
import { SearchBar, CategoryFilter } from '@/components/menu/SearchBar';
import { LoadingPage } from '@/components/ui/spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { getProducts } from '@/services/products';
import type { Product } from '@/types';

function MenuContent() {
  const t = useTranslations('menu');
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    getProducts({
      category: category !== 'all' ? category : undefined,
      search: search || undefined,
    })
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, search]);

  const filteredProducts = useMemo(() => {
    if (!search) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.nameAr.includes(search) ||
        p.descriptionAr.includes(search)
    );
  }, [products, search]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('title')}</h1>
        <p className="text-gray-500 mt-2">{t('subtitle')}</p>
      </div>

      <div className="space-y-6 mb-8">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter selected={category} onChange={setCategory} />
      </div>

      {loading ? (
        <LoadingPage />
      ) : filteredProducts.length === 0 ? (
        <EmptyState title={t('noMeals')} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <MealCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<LoadingPage />}>
      <MenuContent />
    </Suspense>
  );
}
