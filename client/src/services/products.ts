import { request } from './api';
import type { Product } from '@/types';

export async function getProducts(params?: {
  category?: string;
  search?: string;
  featured?: boolean;
}): Promise<Product[]> {
  const searchParams = new URLSearchParams();
  if (params?.category) searchParams.set('category', params.category);
  if (params?.search) searchParams.set('search', params.search);
  if (params?.featured) searchParams.set('featured', 'true');

  const query = searchParams.toString();
  return request<Product[]>(`/products${query ? `?${query}` : ''}`);
}

export async function getProduct(id: string): Promise<Product> {
  return request<Product>(`/products/${id}`);
}

export async function createProduct(token: string, data: Partial<Product>): Promise<Product> {
  return request<Product>('/products', {
    method: 'POST',
    token,
    body: JSON.stringify(data),
  });
}

export async function updateProduct(
  token: string,
  id: string,
  data: Partial<Product>
): Promise<Product> {
  return request<Product>(`/products/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(data),
  });
}

export async function deleteProduct(token: string, id: string): Promise<void> {
  await request(`/products/${id}`, { method: 'DELETE', token });
}
