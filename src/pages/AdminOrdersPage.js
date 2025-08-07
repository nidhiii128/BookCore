import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getOrders, updateOrderStatus } from '../firebase/firestoreService';

const AdminOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, loading: authLoading, logout } = useAuth();
    const navigate = useNavigate();

    const fetchOrdersFromFirestore = useCallback(async () => {
        try {
            if (!user || user.role !== 'admin') { throw new Error('Unauthorized access.'); }
            const data = await getOrders();
            setOrders(data);
        } catch (err) {
            setError(err.message);
            console.error("Error fetching orders for admin from Firestore:", err);
            if (err.code === 'permission-denied') { alert("Permission denied to access orders. Check Firestore Rules."); logout(); navigate('/login'); }
            else { alert("Error fetching orders: " + err.message); }
        } finally {
            setLoading(false);
        }
    }, [user, logout, navigate]);

    const handleAccept = async (orderId, userId, bookId) => {
        if (window.confirm('Are you sure you want to accept this order?')) {
            try {
                if (!user || user.role !== 'admin') { throw new Error('Unauthorized access.'); }
                await updateOrderStatus(orderId, 'accepted', user.firebaseUserUid, userId, bookId);
                alert('Order accepted successfully!');
                fetchOrdersFromFirestore();
            } catch (err) {
                alert(`Error accepting order: ${err.message}`);
                console.error("Error accepting order in Firestore:", err);
                if (err.code === 'permission-denied') { alert("Permission denied. Check Firestore Rules."); }
            }
        }
    };

    const handleReject = async (orderId, userId, bookId) => {
        const notes = prompt('Please provide a reason for rejecting this order (optional):');
        if (window.confirm('Are you sure you want to reject this order?')) {
            try {
                if (!user || user.role !== 'admin') { throw new Error('Unauthorized access.'); }
                await updateOrderStatus(orderId, 'rejected', user.firebaseUserUid, userId, bookId, notes);
                alert('Order rejected successfully!');
                fetchOrdersFromFirestore();
            } catch (err) {
                alert(`Error rejecting order: ${err.message}`);
                console.error("Error rejecting order in Firestore:", err);
                if (err.code === 'permission-denied') { alert("Permission denied. Check Firestore Rules."); }
            }
        }
    };

    useEffect(() => {
        if (user && user.role === 'admin' && !authLoading) {
            fetchOrdersFromFirestore();
        } else if (!user && !authLoading) {
            alert("You need to be logged in to access this page.");
            logout();
            navigate('/login');
        }
    }, [user, authLoading, fetchOrdersFromFirestore, logout, navigate]);

    if (loading || authLoading) return <p style={styles.message}>Loading orders list...</p>;
    if (error) return <p style={{ ...styles.message, color: 'red' }}>Error: {error}</p>;

    return (
        <div className="admin-page-card">
            <h1>Manage Orders</h1>
            <p>View and process all book borrowing and purchase orders.</p>

            <table style={styles.table}>
                <thead>
                    <tr>
                        <th style={styles.th}>Order ID</th>
                        <th style={styles.th}>User</th>
                        <th style={styles.th}>Book</th>
                        <th style={styles.th}>Type</th>
                        <th style={styles.th}>Status</th>
                        <th style={styles.th}>Order Date</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td style={styles.td}>{order.id.substring(0, 8)}...</td>
                            <td style={styles.td}>{order.user?.email || 'N/A'}</td>
                            <td style={styles.td}>{order.book?.title || 'N/A'}</td>
                            <td style={styles.td}>{order.orderType}</td>
                            <td style={styles.td}>{order.status}</td>
                            <td style={styles.td}>{order.orderDate ? new Date(order.orderDate.toDate()).toLocaleDateString() : 'N/A'}</td>
                            <td style={styles.td}>
                                {order.status === 'pending' ? (
                                    <>
                                        <button onClick={() => handleAccept(order.id, order.user.id, order.book.id)} style={styles.acceptButton}>Accept</button>
                                        <button onClick={() => handleReject(order.id, order.user.id, order.book.id)} style={styles.rejectButton}>Reject</button>
                                    </>
                                ) : (
                                    <span style={{ color: order.status === 'accepted' ? 'green' : 'red' }}>{order.status}</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {orders.length === 0 && <p style={{textAlign: 'center', marginTop: '2rem'}}>No orders found.</p>}
        </div>
    );
};

const styles = {
    addButton: { display: 'inline-block', padding: '10px 20px', backgroundColor: 'var(--color-primary)', color: 'white', textDecoration: 'none', borderRadius: '8px', marginBottom: '2rem', fontWeight: '500' },
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '1rem', background: 'var(--bg-primary)' },
    th: { borderBottom: '2px solid var(--border-color)', padding: '12px', textAlign: 'left', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', fontWeight: '600' },
    td: { borderBottom: '1px solid var(--border-color)', padding: '12px', verticalAlign: 'middle', color: 'var(--text-primary)', wordBreak: 'break-all' },
    acceptButton: { padding: '6px 10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '5px', fontSize: '0.85rem' },
    rejectButton: { padding: '6px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '0.85rem' },
    message: { textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: 'var(--text-primary)' },
};

export default AdminOrdersPage;