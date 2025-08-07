// src/pages/DashboardPage.js - FINAL User Dashboard Page (Fully functional & All Errors/Warnings Fixed)

import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { markBookAsReturned } from '../firebase/firestoreService';

const DashboardPage = () => {
    const { user, loading, logout, firebaseUser } = useAuth();
    const navigate = useNavigate();

    const [dashboardData, setDashboardData] = useState(null);
    const [pageLoading, setPageLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDashboardData = useCallback(async () => {
        if (!firebaseUser) {
            setPageLoading(false);
            return;
        }

        try {
            const userDocRef = doc(db, "users", firebaseUser.uid);
            const userDocSnap = await getDoc(userDocRef);

            if (!userDocSnap.exists()) {
                throw new Error('User profile not found in Firestore.');
            }
            const fetchedUserData = userDocSnap.data();

            if (fetchedUserData.borrowedBooks && fetchedUserData.borrowedBooks.length > 0) {
                const populatedBorrowedBooks = await Promise.all(
                    fetchedUserData.borrowedBooks.map(async (item) => {
                        const bookDoc = await getDoc(item.book);
                        return {
                            ...item,
                            book: bookDoc.exists() ? { id: bookDoc.id, ...bookDoc.data() } : null
                        };
                    })
                );
                fetchedUserData.borrowedBooks = populatedBorrowedBooks.filter(item => item.book !== null);
            }
            
            setDashboardData(fetchedUserData);

        } catch (err) {
            setError(err.message);
            console.error("Error fetching dashboard data from Firestore:", err);
            if (err.code === 'permission-denied') {
                alert("Permission denied to access profile. Check Firestore Rules or login status.");
                logout();
                navigate('/login');
            } else if (err.message.includes("Failed to fetch") || err.message.includes("Network")) {
                alert("Network error. Please try again later.");
                logout();
                navigate('/login');
            }
        } finally {
            setPageLoading(false);
        }
    }, [firebaseUser, logout, navigate]);

    useEffect(() => {
        if (firebaseUser && !loading) {
            fetchDashboardData();
        } else if (!firebaseUser && !loading) {
            alert("You need to be logged in to access this page.");
            logout();
            navigate('/login');
        }
    }, [firebaseUser, loading, fetchDashboardData, logout, navigate]);

    if (loading || pageLoading) {
        return <div className="dashboard-container"><p className="dashboard-placeholder-text">Loading your dashboard...</p></div>;
    }

    if (error) {
        return <div className="dashboard-container" style={{ color: 'red' }}><p className="dashboard-placeholder-text">Error: {error}</p></div>;
    }

    if (!firebaseUser) {
        return <div className="dashboard-container"><p className="dashboard-placeholder-text">Redirecting to login...</p></div>;
    }

    const handleResumeReading = (pdfUrl) => {
        if (pdfUrl) {
            window.open(pdfUrl, '_blank');
        } else {
            alert('PDF not available for this book.');
        }
    };

    const handleReturnBook = async (bookId, borrowedDate) => {
        if (window.confirm('Are you sure you want to mark this book as returned?')) {
            try {
                if (!firebaseUser || !user) { throw new Error('User not authenticated.'); }
                await markBookAsReturned(firebaseUser.uid, bookId, borrowedDate);
                alert('Book marked as returned!');
                fetchDashboardData();
            } catch (err) {
                alert(`Error returning book: ${err.message}`);
                console.error("Error returning book:", err);
                if (err.code === 'permission-denied') {
                    alert("Permission denied. Check Firestore Rules.");
                }
            }
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <img src={user?.picture || `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=random`} alt="User avatar" className="dashboard-avatar" />
                <h1 className="dashboard-welcome-message">Welcome back, {user?.name || firebaseUser.email}!</h1>
                <p className="dashboard-sub-header">Here’s a snapshot of your reading journey.</p>
            </div>

            {user?.role === 'admin' && (
                <div className="dashboard-admin-panel">
                    <h2>Admin Tools</h2>
                    <p>You have administrative privileges.</p>
                    <Link to="/admin/dashboard" className="dashboard-admin-link">Go to Admin Control Panel</Link>
                </div>
            )}

            <div className="dashboard-main-grid">
                <div className="dashboard-card">
                    <h2>Continue Reading</h2>
                    {dashboardData?.borrowedBooks && dashboardData.borrowedBooks.length > 0 ? (
                        dashboardData.borrowedBooks
                            .filter(item => !item.returnDate)
                            .map(item => (
                                item.book ? (
                                    <div key={item.book.id} className="dashboard-continue-reading-item">
                                        <img src={item.book.coverImageUrl} alt={item.book.title} className="dashboard-continue-reading-cover" />
                                        <div className="dashboard-continue-reading-details">
                                            {/* CRITICAL FIX: Wrap adjacent elements in Fragment */}
                                            <React.Fragment>
                                                <h3>{item.book.title}</h3>
                                                <p>by {item.book.author}</p>
                                                <div className="dashboard-progress-bar-container">
                                                    <div className="dashboard-progress-bar" style={{ width: `${item.readingProgress || 0}%` }}></div>
                                                </div>
                                                <p>{item.readingProgress || 0}% Complete</p>
                                                <button 
                                                    className="dashboard-resume-button"
                                                    onClick={() => handleResumeReading(item.book?.pdfUrl)}
                                                >
                                                    Resume Reading
                                                </button>
                                            </React.Fragment>
                                        </div>
                                    </div>
                                ) : null
                            ))
                    ) : (
                        <p className="dashboard-placeholder-text">No books in progress. Start reading something!</p>
                    )}
                </div>

                <div className="dashboard-card">
                    <h2>Reading Activity</h2>
                    <div className="dashboard-stats-container">
                        <div className="dashboard-stat-item">
                            <div className="dashboard-stat-value">{dashboardData?.totalBooksRead || 0}</div>
                            <div className="dashboard-stat-label">Books Read</div>
                        </div>
                        <div className="dashboard-stat-item">
                            <div className="dashboard-stat-value">{dashboardData?.totalHoursRead || 0}</div>
                            <div className="dashboard-stat-label">Hours Read</div>
                        </div>
                        <div className="dashboard-stat-item">
                            <div className="dashboard-stat-value">{dashboardData?.genresExplored?.length || 0}</div>
                            <div className="dashboard-stat-label">Genres Explored</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="dashboard-card dashboard-full-width-card">
                <h2>Currently Borrowed Books</h2>
                {dashboardData?.borrowedBooks && dashboardData.borrowedBooks.length > 0 ? (
                    <div className="dashboard-borrowed-books-grid">
                        {dashboardData.borrowedBooks
                            .filter(item => !item.returnDate)
                            .map(item => (
                                item.book ? (
                                    <div key={item.book.id} className="dashboard-borrowed-book-item">
                                        <img src={item.book.coverImageUrl} alt={item.book.title} className="dashboard-borrowed-book-cover" />
                                        <div className="dashboard-borrowed-book-details">
                                            {/* CRITICAL FIX: Wrap adjacent elements in Fragment */}
                                            <React.Fragment>
                                                <h3>{item.book.title}</h3>
                                                <p>by {item.book.author}</p>
                                                <p>Due Date: {item.dueDate ? new Date(item.dueDate.toDate()).toLocaleDateString() : 'N/A'}</p>
                                                <button 
                                                    className="dashboard-return-button"
                                                    onClick={() => handleReturnBook(item.book.id, item.borrowDate)}
                                                >
                                                    Return Book
                                                </button>
                                            </React.Fragment>
                                        </div>
                                    </div>
                                ) : null
                            ))}
                    </div>
                ) : (
                    <p className="dashboard-placeholder-text">You currently have no borrowed books.</p>
                )}
            </div>

            <div className="dashboard-card dashboard-full-width-card">
                <h2>AI Recommended Books</h2>
                <p className="dashboard-placeholder-text">Personalized recommendations will appear here based on your reading history.</p>
            </div>

            <button className="dashboard-logout-button" onClick={logout}>
                Logout
            </button>
        </div>
    );
};

export default DashboardPage;