// Order utility functions for localStorage management

const ORDERS_STORAGE_KEY = 'woodenjug_orders';

// Generate order number
const generateOrderNumber = () => {
  return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Create a new order
export const createOrder = (orderData) => {
  try {
    const order = {
      _id: `order-${Date.now()}`,
      orderNumber: generateOrderNumber(),
      items: orderData.items || [],
      customer: {
        name: orderData.customerName || "Guest",
        email: orderData.customerEmail || "",
        phone: orderData.customerPhone || "",
      },
      billing: {
        street: orderData.billingStreet || "",
        city: orderData.billingCity || "",
        state: orderData.billingState || "",
        zipCode: orderData.billingZipCode || "",
        country: orderData.billingCountry || "",
      },
      shipping: {
        name: orderData.shippingName || orderData.customerName || "Guest",
        street: orderData.shippingStreet || "",
        city: orderData.shippingCity || "",
        state: orderData.shippingState || "",
        zipCode: orderData.shippingZipCode || "",
        country: orderData.shippingCountry || "",
      },
      status: "pending",
      subtotal: orderData.subtotal || 0,
      discount: orderData.discount || 0,
      taxRate: orderData.taxRate || 0.1,
      tax: orderData.tax || 0,
      shippingCost: orderData.shippingCost || 0,
      total: orderData.total || 0,
      notes: orderData.notes || "",
      paidAmount: orderData.paidAmount || 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Save order to localStorage
    const orders = getAllOrders();
    orders.push(order);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));

    // Return order ID for redirect
    return order._id;
  } catch (err) {
    console.error('Error creating order:', err);
    return null;
  }
};

// Get single order by ID
export const getOrder = (orderId) => {
  try {
    const orders = getAllOrders();
    return orders.find(order => order._id === orderId) || null;
  } catch (err) {
    console.error('Error fetching order:', err);
    return null;
  }
};

// Get all orders
export const getAllOrders = () => {
  try {
    const orders = localStorage.getItem(ORDERS_STORAGE_KEY);
    return orders ? JSON.parse(orders) : [];
  } catch (err) {
    console.error('Error reading orders from localStorage:', err);
    return [];
  }
};

// Update order status
export const updateOrderStatus = (orderId, status) => {
  try {
    const orders = getAllOrders();
    const orderIndex = orders.findIndex(o => o._id === orderId);
    
    if (orderIndex > -1) {
      orders[orderIndex].status = status;
      orders[orderIndex].updatedAt = new Date().toISOString();
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
      return orders[orderIndex];
    }
    return null;
  } catch (err) {
    console.error('Error updating order:', err);
    return null;
  }
};

// Calculate totals for an order
export const calculateOrderTotals = (items, discount = 0, taxRate = 0.1, shippingCost = 0) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const tax = (subtotal - discountAmount) * taxRate;
  const total = subtotal - discountAmount + tax + shippingCost;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    discountAmount: parseFloat(discountAmount.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
};
