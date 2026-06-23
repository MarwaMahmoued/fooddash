import { readData, writeData, generateId } from '../utils/fileStore.js';
import { VALID_STATUSES } from './authController.js';

export function getAllOrders(req, res) {
  try {
    const orders = readData('orders.json');

    // Customers only see their own orders
    if (req.user.role === 'customer') {
      const userOrders = orders.filter((o) => o.userId === req.user.id);
      return res.json(userOrders);
    }

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
}

export function getOrderById(req, res) {
  try {
    const orders = readData('orders.json');
    const order = orders.find((o) => o.id === req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (req.user.role === 'customer' && order.userId !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch order', error: error.message });
  }
}

export function createOrder(req, res) {
  try {
    const { items, customerInfo, paymentMethod, total } = req.body;

    if (!items || !items.length || !customerInfo || !paymentMethod || total === undefined) {
      return res.status(400).json({ message: 'Items, customer info, payment method, and total are required' });
    }

    const orders = readData('orders.json');
    const newOrder = {
      id: generateId('order'),
      userId: req.user.id,
      items,
      customerInfo,
      paymentMethod,
      total: parseFloat(total),
      status: 'Pending',
      statusHistory: [
        { status: 'Pending', timestamp: new Date().toISOString() },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    orders.push(newOrder);
    writeData('orders.json', orders);

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
}

export function updateOrderStatus(req, res) {
  try {
    const { status } = req.body;

    if (!status || !VALID_STATUSES.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${VALID_STATUSES.join(', ')}` });
    }

    const orders = readData('orders.json');
    const index = orders.findIndex((o) => o.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ message: 'Order not found' });
    }

    orders[index].status = status;
    orders[index].updatedAt = new Date().toISOString();
    orders[index].statusHistory.push({
      status,
      timestamp: new Date().toISOString(),
    });

    writeData('orders.json', orders);

    res.json(orders[index]);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update order status', error: error.message });
  }
}

export function getDashboardStats(req, res) {
  try {
    const orders = readData('orders.json');
    const products = readData('products.json');

    const totalOrders = orders.length;
    const pendingOrders = orders.filter((o) => o.status === 'Pending').length;
    const totalRevenue = orders
      .filter((o) => o.status === 'Delivered')
      .reduce((sum, o) => sum + o.total, 0);

    const recentOrders = [...orders]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    res.json({
      totalProducts: products.length,
      totalOrders,
      pendingOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard stats', error: error.message });
  }
}
