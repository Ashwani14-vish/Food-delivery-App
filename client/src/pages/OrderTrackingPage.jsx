import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import connectSocket from '../services/socket';

const statusSteps = [
  { key: 'pending', label: 'Order Placed', description: 'Your order has been placed successfully' },
  { key: 'confirmed', label: 'Order Confirmed', description: 'Restaurant has confirmed your order' },
  { key: 'preparing', label: 'Preparing', description: 'Your food is being prepared' },
  { key: 'out_for_delivery', label: 'Out for Delivery', description: 'Delivery partner is on the way' },
  { key: 'delivered', label: 'Delivered', description: 'Your order has been delivered' }
];

const OrderTrackingPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
    const socket = connectSocket();
    socket.emit('join', `order_${id}`);

    socket.on('order_status', (data) => {
      if (data.orderId === id) {
        setOrder((prev) => ({ ...prev, status: data.status }));
      }
    });

    return () => {
      socket.off('order_status');
    };
  }, [id]);

  const fetchOrder = async () => {
    try {
      const { data } = await API.get(`/orders/${id}`);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIndex = (status) => {
    return statusSteps.findIndex((s) => s.key === status);
  };

  const currentIndex = getStatusIndex(order?.status);

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!order) {
    return <div className="container"><h2>Order not found</h2></div>;
  }

  return (
    <div className="container">
      <div className="order-tracking">
        <div className="tracking-header">
          <h2>Track Your Order</h2>
          <p className="order-id">Order ID: {order._id}</p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: 4 }}>
            Restaurant: {order.restaurant?.name}
          </p>
          {order.status === 'out_for_delivery' || order.status === 'preparing' ? (
            <p style={{ color: '#e23744', fontWeight: 600, marginTop: 8 }}>
              🛵 Delivery partner: {order.deliveryPartner?.name || 'Assigning...'}
            </p>
          ) : null}
        </div>

        <div className="status-timeline">
          {statusSteps.map((step, index) => {
            const isActive = index <= currentIndex;
            const isCompleted = index < currentIndex || (index === currentIndex && order.status === 'delivered');
            return (
              <div
                key={step.key}
                className={`status-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              >
                <h4>{step.label}</h4>
                <p>{step.description}</p>
                {isActive && index === currentIndex && (
                  <p style={{ color: '#e23744', fontWeight: 500, fontSize: '0.85rem', marginTop: 2 }}>
                    {order.status === 'preparing' ? '⏳ In progress...' : 
                     order.status === 'out_for_delivery' ? '📍 On the way...' : ''}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 24, padding: 16, background: '#f8f9fa', borderRadius: 8 }}>
          <h4 style={{ marginBottom: 8 }}>Order Summary</h4>
          {order.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: 4 }}>
              <span>{item.name} x{item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <hr style={{ margin: '8px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>Total</span>
            <span>₹{order.total}</span>
          </div>
          <div style={{ marginTop: 8, fontSize: '0.85rem', color: '#666' }}>
            Payment: {order.paymentMethod} • {order.paymentStatus}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;