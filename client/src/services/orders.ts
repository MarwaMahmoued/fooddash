import { request } from './api';
import type { CustomerInfo, DashboardStats, Order, PaymentMethod } from '@/types';

export async function getOrders(token: string): Promise<Order[]> {
  return request<Order[]>('/orders', { token });
}

export async function getOrder(token: string, id: string): Promise<Order> {
  return request<Order>(`/orders/${id}`, { token });
}

export async function createOrder(
  token: string,
  data: {
    items: { productId: string; name: string; price: number; quantity: number; image: string }[];
    customerInfo: CustomerInfo;
    paymentMethod: PaymentMethod;
    total: number;
  }
): Promise<Order> {
  return request<Order>('/orders', {
    method: 'POST',
    token,
    body: JSON.stringify(data),
  });
}

export async function updateOrderStatus(
  token: string,
  id: string,
  status: string
): Promise<Order> {
  return request<Order>(`/orders/${id}/status`, {
    method: 'PATCH',
    token,
    body: JSON.stringify({ status }),
  });
}

export async function getDashboardStats(token: string): Promise<DashboardStats> {
  return request<DashboardStats>('/orders/stats', { token });
}
