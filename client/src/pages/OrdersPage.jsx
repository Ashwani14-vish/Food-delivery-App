import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders/my-orders');
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#fff3cd',
      confirmed: '#cce5ff',
      preparing: '#d4edda',
      out_for_delivery: '#d4edda',
      delivered: '#48c479',
      cancelled: '#f8d7da'
    };
    return colors[status] || '#eee';
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: 24 }}>My Orders</h2>
      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
          <h3>No orders yet</h3>
          <p style={{ marginBottom: 16 }}>Start by ordering from a restaurant</p>
          <Link to="/" className="nav-btn nav-btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
            Browse Restaurants
          </Link>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div>
                  <strong>{order.restaurant?.name || 'Restaurant'}</strong>
                  <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: 8 }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <span className={`order-status-badge ${order.status}`}>
                  {order.status.replace(/_/g, ' ')}
                </span>
              </div>
              <div style={{ marginBottom: 8 }}>
                {order.items.map((item, i) => (
                  <span key={i} style={{ fontSize: '0.9rem', color: '#666' }}>
                    {item.name} x{item.quantity}{i < order.items.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>₹{order.total}</strong>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link
                    to={`/orders/${order._id}`}
                    className="nav-btn nav-btn-primary"
                    style={{ textDecoration: 'none', fontSize: '0.85rem', padding: '6px 16px' }}
                  >
                    Track
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;