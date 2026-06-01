// Cart utility functions for localStorage management

const CART_STORAGE_KEY = 'woodenjug_cart';

// Get all cart items from localStorage
export const getCartItems = () => {
  try {
    const cart = localStorage.getItem(CART_STORAGE_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (err) {
    console.error('Error reading cart from localStorage:', err);
    return [];
  }
};

// Add item to cart
export const addToCart = (product) => {
  try {
    const cart = getCartItems();
    
    const existingIndex = cart.findIndex(
      item => item._id === product._id && item.option === product.option
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += product.quantity || 1;
    } else {
      const newItem = {
        ...product,
        quantity: product.quantity || 1,
        cartItemId: `${product._id}-${product.option || 'default'}-${Date.now()}`,
        addedAt: new Date().toISOString(),
      };
      cart.push(newItem);
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));

    // 🔥 notify react listeners that cart changed
    window.dispatchEvent(new Event("woodenjug_cart_updated"));

    return cart;
  } catch (err) {
    console.error('Error adding to cart:', err);
    return [];
  }
};


// Remove item from cart by cartItemId
export const removeFromCart = (cartItemId) => {
  try {
    const cart = getCartItems();
    const filtered = cart.filter(item => item.cartItemId !== cartItemId);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event("woodenjug_cart_updated"));
    return filtered;
  } catch (err) {
    console.error('Error removing from cart:', err);
    return [];
  }
};

// Update quantity
export const updateCartQuantity = (cartItemId, newQuantity) => {
  try {
    if (newQuantity < 1) return removeFromCart(cartItemId);

    const cart = getCartItems();
    const item = cart.find(i => i.cartItemId === cartItemId);
    
    if (item) {
      item.quantity = newQuantity;
    }

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    window.dispatchEvent(new Event("woodenjug_cart_updated"));
    return cart;
  } catch (err) {
    console.error('Error updating cart quantity:', err);
    return [];
  }
};

// Clear entire cart
export const clearCart = () => {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  } catch (err) {
    console.error('Error clearing cart:', err);
    return [];
  }
};
