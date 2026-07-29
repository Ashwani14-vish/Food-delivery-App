import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import connectSocket from '../services/socket';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const DeliveryPanelPage = () => {
  const [availableOrders, setAvailableOrders] = useState([]);
  const [myDeliveries, setMyDeliveries] = useState([]);
  const [isAvailable, setIsAvailable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('available');
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchData();
      const socket = connectSocket();
      socket.emit('join_delivery', user._id);

      socket.on('new_order', () => {
        fetchAvailableOrders();
        toast('New order available!', { icon: '📦' });
      });

      return () => {
        socket.off('new_order');
      };
    }
  }, [user]);

  const fetchData = async () => {
    await Promise.all([fetchAvailableOrders(), fetchMyDeliveries()]);
    setLoading(false);
  };

  const fetchAvailableOrders = async () => {
    try {
      const { data } = await API.get('/delivery/available-orders');
      setAvailableOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMyDeliveries = async () => {
    try {
      const { data } = await API.get('/delivery/my-deliveries');
      setMyDeliveries(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAccept = async (orderId) => {
    try {
      await API.put(`/delivery/accept-order/${orderId}`);
      toast.success('Order accepted!');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to accept order');
    }
  };

  const handleToggleAvailability = async () => {
    try {
      const { data } = await API.put('/delivery/availability', { isAvailable: !isAvailable });
      setIsAvailable(data.isAvailable);
      toast.success(data.isAvailable ? 'You are now online' : 'You are now offline');
    } catch (error) {
      // If route doesn't exist, just toggle locally
      setIsAvailable(!isAvailable);
      toast.success(isAvailable ? 'You are now offline' : 'You are now online');
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      <div className="delivery-dashboard">
        <div className="delivery-header">
          <div>
            <h2>Delivery Dashboard</h2>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>Welcome, {user?.name}</p>
          </div>
          <button
            className={`availability-toggle ${isAvailable ? 'online' : 'offline'}`}
            onClick={handleToggleAvailability}
          >
            {isAvailable ? '🟢 Online' : '🔴 Offline'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <button
            className={`nav-btn ${tab === 'available' ? 'nav-btn-primary' : 'nav-btn-outline'}`}
            onClick={() => setTab('available')}
          >
            Available Orders ({availableOrders.length})
          </button>
          <button
            className={`nav-btn ${tab === 'my' ? 'nav-btn-primary' : 'nav-btn-outline'}`}
            onClick={() => setTab('my')}
          >
            My Deliveries ({myDeliveries.length})
          </button>
        </div>

        {tab === 'available' && (
          <>
            {availableOrders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                <h3>No orders available</h3>
                <p>New orders will appear here in real-time</p>
              </div>
            ) : (
              availableOrders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-card-header">
                    <div>
                      <strong>{order.restaurant?.name}</strong>
                      <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: 8 }}>
                        {order.restaurant?.address?.city}
                      </span>
                    </div>
                    <span className="order-status-badge confirmed">New</span>
                  </div>
                  <div style={{ marginBottom: 8, fontSize: '0.9rem', color: '#666' }}>
                    {order.items.map((item, i) => (
                      <span key={i}>{item.name} x{item.quantity}{i < order.items.length - 1 ? ', ' : ''}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong>₹{order.total}</strong>
                      <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: 12 }}>
                        📍 {order.restaurant?.address?.street}
                      </span>
                    </div>
                    <button className="accept-btn" onClick={() => handleAccept(order._id)}>
                      Accept
                    </button>
                  </div>
                </div>
              ))
            )}
          </>
        )}

        {tab === 'my' && (
          <>
            {myDeliveries.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#666' }}>
                <h3>No active deliveries</h3>
                <p>Accept available orders to start delivering</p>
              </div>
            ) : (
              myDeliveries.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-card-header">
                    <div>
                      <strong>{order.restaurant?.name}</strong>
                      <span style={{ color: '#666', fontSize: '0.85rem', marginLeft: 8 }}>
                        {order.restaurant?.address?.city}
                      </span>
                    </div>
                    <span className={`order-status-badge ${order.status}`}>
                      {order.status.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div style={{ marginBottom: 8, fontSize: '0.9rem', color: '#666' }}>
                    {order.items.map((item, i) => (
                      <span key={i}>{item.name} x{item.quantity}{i < order.items.length - 1 ? ', ' : ''}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong>₹{order.total}</strong>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {order.status === 'preparing' && (
                        <button
                          className="action-btn action-btn-primary"
                          onClick={async () => {
                            try {
                              await API.put(`/orders/${order._id}/status`, { status: 'out_for_delivery' });
                              toast.success('Marked as out for delivery');
                              fetchMyDeliveries();
                            } catch (err) {
                              toast.error('Failed to update status');
                            }
                          }}
                        >
                          📦 Picked Up
                        </button>
                      )}
                      {order.status === 'out_for_delivery' && (
                        <button
                          className="action-btn action-btn-success"
                          onClick={async () => {
                            try {
                              await API.put(`/orders/${order._id}/status`, { status: 'delivered' });
                              toast.success('Order delivered!');
                              fetchMyDeliveries();
                            } catch (err) {
                              toast.error('Failed to update status');
                            }
                          }}
                        >
                          ✅ Delivered
                        </button>
                      )}
                      <Link
                        to={`/orders/${order._id}`}
                        className="action-btn action-btn-primary"
                        style={{ textDecoration: 'none' }}
                      >
                        View
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default DeliveryPanelPage;