import React, { useState, useEffect } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, ordersRes, usersRes] = await Promise.all([
        API.get('/admin/analytics'),
        API.get('/admin/orders'),
        API.get('/admin/users')
      ]);
      setStats(statsRes.data);
      // orders can be returned as array or as { orders: [...] }
      setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : (ordersRes.data.orders || []));
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status });
      toast.success(`Order ${status}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  const handleUpdateUserRole = async (userId, role) => {
    try {
      await API.put(`/admin/users/${userId}/role`, { role });
      toast.success(`User role updated to ${role}`);
      fetchData();
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: 24 }}>Admin Dashboard</h2>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <button className={`nav-btn ${activeTab === 'overview' ? 'nav-btn-primary' : 'nav-btn-outline'}`}
          onClick={() => setActiveTab('overview')}>Overview</button>
        <button className={`nav-btn ${activeTab === 'orders' ? 'nav-btn-primary' : 'nav-btn-outline'}`}
          onClick={() => setActiveTab('orders')}>Orders ({orders.length})</button>
        <button className={`nav-btn ${activeTab === 'users' ? 'nav-btn-primary' : 'nav-btn-outline'}`}
          onClick={() => setActiveTab('users')}>Users ({users.length})</button>
      </div>

      {activeTab === 'overview' && stats && (
        <>
          <div className="admin-stats-grid">
            <div className="stat-card">
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
            <div className="stat-card">
              <h3>₹{stats.totalRevenue?.toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalUsers}</h3>
              <p>Users</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalRestaurants}</h3>
              <p>Restaurants</p>
            </div>
            <div className="stat-card">
              <h3>{stats.totalDeliveryPartners}</h3>
              <p>Delivery Partners</p>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: 12, padding: 20, boxShadow: 'var(--shadow)' }}>
            <h3 style={{ marginBottom: 16 }}>Orders by Status</h3>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {(stats.ordersByStatus || []).map((item) => (
                <div key={item._id} style={{ textAlign: 'center', padding: '12px 20px', background: '#f8f9fa', borderRadius: 8, minWidth: 120 }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#e23744' }}>{item.count}</div>
                  <div style={{ fontSize: '0.85rem', color: '#666', textTransform: 'capitalize' }}>{item._id.replace(/_/g, ' ')}</div>
                </div>
              ))}
            </div>
          </div>

          {(stats.dailyRevenue && stats.dailyRevenue.length > 0) && (
            <div style={{ marginTop: 20, background: 'white', borderRadius: 12, padding: 20, boxShadow: 'var(--shadow)' }}>
              <h3 style={{ marginBottom: 16 }}>Daily Revenue (Last 7 Days)</h3>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                {stats.dailyRevenue.map((day) => (
                  <div key={day._id} style={{ textAlign: 'center', padding: '12px', background: '#f8f9fa', borderRadius: 8, minWidth: 100 }}>
                    <div style={{ fontSize: '0.85rem', color: '#666' }}>{new Date(day._id).toLocaleDateString()}</div>
                    <div style={{ fontWeight: 700, color: '#48c479' }}>₹{day.revenue}</div>
                    <div style={{ fontSize: '0.8rem', color: '#666' }}>{day.count} orders</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'orders' && (
        <div className="admin-table">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Restaurant</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>{order._id.slice(-8)}</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>{order.restaurant?.name || 'N/A'}</td>
                  <td>₹{order.total}</td>
                  <td><span className={`order-status-badge ${order.status}`}>{order.status.replace(/_/g, ' ')}</span></td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order._id, e.target.value)}
                      style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="admin-table">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td><strong>{user.name}</strong></td>
                  <td>{user.email}</td>
                  <td>{user.phone || '—'}</td>
                  <td><span className={`order-status-badge ${user.role}`}>{user.role}</span></td>
                  <td>
                    <select
                      value={user.role}
                      onChange={(e) => handleUpdateUserRole(user._id, e.target.value)}
                      style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #ddd' }}
                    >
                      <option value="user">User</option>
                      <option value="delivery">Delivery</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;