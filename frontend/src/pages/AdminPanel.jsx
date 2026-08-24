import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

// AdminPanel Component (Lazy loaded via React.lazy)
const AdminPanel = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/v1/orders?all=true", {
        headers: {
          Authorization: `Bearer ${token || "demo-token-12345"}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      const data = await response.json();
      setOrders(data.data || []);
    } catch (err) {
      console.error("Admin order fetch error:", err);
      setError("Unable to load orders. Make sure backend is running and you are authenticated.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [token]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      const response = await fetch(`http://localhost:5000/api/v1/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token || "demo-token-12345"}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Update local orders list
        setOrders((prev) =>
          prev.map((ord) => (ord._id === orderId ? { ...ord, status: newStatus } : ord))
        );
      } else {
        alert(data.message || "Failed to update order status");
      }
    } catch (err) {
      console.error("Status update error:", err);
      alert("Error updating order status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="admin-page">
      <div className="page-header">
        <h2>Admin Management Panel ⚙️</h2>
        <p>Manage customer orders and update real-time fulfillment status.</p>
      </div>

      <div className="admin-actions">
        <button onClick={fetchOrders} className="btn-secondary" disabled={loading}>
          🔄 Refresh Orders
        </button>
      </div>

      {loading && <div className="loading-state">Loading admin orders...</div>}
      {!loading && error && <div className="error-state">{error}</div>}

      {!loading && !error && (
        <div className="orders-table-container">
          {orders.length === 0 ? (
            <div className="empty-state">No orders found in database.</div>
          ) : (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Restaurant</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Update Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <code>{order._id.substring(order._id.length - 6)}</code>
                    </td>
                    <td>
                      <strong>{order.customerId?.name || "Customer"}</strong>
                      <div className="sub-text">{order.customerId?.email}</div>
                    </td>
                    <td>
                      <strong>{order.restaurantId?.name || "Restaurant"}</strong>
                      <div className="sub-text">{order.restaurantId?.cuisine}</div>
                    </td>
                    <td>
                      {order.items?.map((item, idx) => (
                        <div key={idx}>
                          {item.itemName || item.name} x {item.quantity}
                        </div>
                      ))}
                    </td>
                    <td>₹{order.totalAmount}</td>
                    <td>
                      <span className={`status-pill status-${order.status}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      >
                        <option value="pending">pending</option>
                        <option value="preparing">preparing</option>
                        <option value="out-for-delivery">out-for-delivery</option>
                        <option value="delivered">delivered</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
