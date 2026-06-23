'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { Pencil, Trash2, Plus } from 'lucide-react';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { ProductForm } from '@/components/admin/ProductForm';
import { LoadingPage } from '@/components/ui/spinner';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/services/products';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

function AdminProductsContent() {
  const t = useTranslations('admin');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();

  const fetchProducts = () => {
    getProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (data: Partial<Product>) => {
    if (!token) return;
    try {
      if (editingProduct) {
        await updateProduct(token, editingProduct.id, data);
      } else {
        await createProduct(token, data);
      }
      toast.success(t('productSaved'));
      setShowForm(false);
      setEditingProduct(undefined);
      fetchProducts();
    } catch {
      toast.error(tCommon('error'));
    }
  };

  const handleDelete = async (id: string) => {
    if (!token || !confirm(t('deleteConfirm'))) return;
    try {
      await deleteProduct(token, id);
      toast.success(t('productDeleted'));
      fetchProducts();
    } catch {
      toast.error(tCommon('error'));
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{t('products')}</h1>
        <Button onClick={() => { setEditingProduct(undefined); setShowForm(true); }} className="gap-2">
          <Plus className="h-4 w-4" />
          {t('addProduct')}
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <AdminSidebar />
        <div className="flex-1 space-y-6">
          {showForm && (
            <ProductForm
              product={editingProduct}
              onSubmit={handleSubmit}
              onCancel={() => { setShowForm(false); setEditingProduct(undefined); }}
            />
          )}

          {loading ? (
            <LoadingPage />
          ) : products.length === 0 ? (
            <EmptyState title={t('noProducts')} />
          ) : (
            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="64px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold truncate">
                          {locale === 'ar' ? product.nameAr : product.name}
                        </h3>
                        {product.featured && <Badge variant="secondary">{t('featured')}</Badge>}
                      </div>
                      <p className="text-sm text-gray-500">{product.category}</p>
                      <p className="text-primary font-semibold">{formatPrice(product.price, locale)}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => { setEditingProduct(product); setShowForm(true); }}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-500 hover:text-red-600"
                        onClick={() => handleDelete(product.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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

export default function AdminProductsPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminProductsContent />
    </ProtectedRoute>
  );
}
