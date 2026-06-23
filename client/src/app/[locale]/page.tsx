'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ArrowRight, Pizza, Beef, Coffee, IceCream, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MealCard } from '@/components/menu/MealCard';
import { LoadingPage } from '@/components/ui/spinner';
import { getProducts } from '@/services/products';
import type { Product } from '@/types';

const categoryIcons: Record<string, React.ElementType> = {
  Pizza: Pizza,
  Burger: Beef,
  Pasta: Utensils,
  Drinks: Coffee,
  Desserts: IceCream,
};

export default function HomePage() {
  const t = useTranslations('home');
  const tCat = useTranslations('categories');
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts({ featured: true })
      .then(setFeatured)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['Pizza', 'Burger', 'Pasta', 'Drinks', 'Desserts'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-green-50">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6 animate-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                {t('heroTitle')}
              </h1>
              <p className="text-lg text-gray-600 max-w-lg">{t('heroSubtitle')}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/menu">
                  <Button size="lg" className="gap-2">
                    {t('orderNow')}
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/menu">
                  <Button size="lg" variant="outline">{t('browseMenu')}</Button>
                </Link>
              </div>
            </div>
            <div className="relative h-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop"
                alt="Delicious food"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">{t('categories')}</h2>
          <p className="text-gray-500 mt-2">{t('categoriesSubtitle')}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Utensils;
            return (
              <Link
                key={cat}
                href={`/menu?category=${cat}`}
                className="group flex flex-col items-center gap-3 rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md hover:border-primary/30"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </div>
                <span className="font-medium text-gray-700">{tCat(cat as 'Pizza')}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Meals */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{t('featuredMeals')}</h2>
              <p className="text-gray-500 mt-2">{t('featuredSubtitle')}</p>
            </div>
            <Link href="/menu">
              <Button variant="outline" className="hidden sm:flex gap-2">
                {t('browseMenu')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          {loading ? (
            <LoadingPage />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <MealCard key={product.id} product={product} compact />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <div className="rounded-2xl bg-gradient-to-r from-primary to-orange-400 p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('ctaTitle')}</h2>
          <p className="text-orange-100 mb-8 max-w-lg mx-auto">{t('ctaSubtitle')}</p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100">
              {t('getStarted')}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
