import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';

const CartPage = () => {
  const { cart, updateQuantity, removeItem, clearCart, getCartTotal } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Please login to place an order');
      navigate('/login');
      return;
    }

    try {
      const orderData = {
        restaurantId: cart.restaurant._id,
        items: cart.items.map(item => ({
          menuItemId: item.menuItemId || item._id,
          quantity: item.quantity
        })),
        deliveryAddress: user.address || { street: '123 Main St', city: 'Mumbai', state: 'Maharashtra', zip: '400001' },
        paymentMethod: 'cash'
      };

      await API.post('/orders', orderData);
      toast.success('Order placed successfully!');
      clearCart();
      navigate('/orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place order');
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="container">
        <div className="cart-page" style={{ textAlign: 'center', padding: '60px 0' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: 12 }}>🛒</h2>
          <h3>Your cart is empty</h3>
          <p style={{ color: '#666', marginBottom: 20 }}>Add items from a restaurant to get started</p>
          <Link to="/" className="nav-btn nav-btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const deliveryFee = cart.restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="container">
      <div className="cart-page">
        <h2 style={{ marginBottom: 20 }}>Your Cart</h2>
        <p style={{ color: '#666', marginBottom: 16 }}>
          From: <strong>{cart.restaurant?.name}</strong>
        </p>

        {cart.items.map((item) => (
          <div key={item._id} className="cart-item">
            <div>
              <h4>{item.name}</h4>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>₹{item.price} each</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="menu-item-actions">
                <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                <span className="qty-display">{item.quantity}</span>
                <button className="qty-btn" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
              </div>
              <div style={{ fontWeight: 700, minWidth: 60, textAlign: 'right' }}>
                ₹{item.price * item.quantity}
              </div>
              <button
                onClick={() => removeItem(item._id)}
                style={{
                  background: 'none', border: 'none', fontSize: '1.2rem',
                  cursor: 'pointer', color: '#dc3545', padding: '0 4px'
                }}
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        <div className="cart-summary">
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="cart-summary-row">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="cart-summary-row cart-total">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Place Order • ₹{total}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;