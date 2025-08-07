import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google'; // Required for GoogleLogin button
import { AuthProvider, useAuth } from './context/AuthContext';

// --- Import Layouts and Route Protectors ---
import Layout from './components/Layout';
import AdminLayout from './components/AdminLayout'; // Admin specific layout
import AdminRoute from './components/AdminRoute'; // Admin role protector
import ProtectedRoute from './components/ProtectedRoute'; // General authenticated user protector

// --- Import Pages ---
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import LoginPage from './pages/LoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminAddBookPage from './pages/AdminAddBookPage';
import AdminBookListPage from './pages/AdminBookListPage';
import AdminEditBookPage from './pages/AdminEditBookPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminUsersPage from './pages/AdminUsersPage';
import BookDetailPage from './pages/BookDetailPage';

// --- Google Client ID (from your Google Cloud Console) ---
const googleClientId = "906978735051-9uo1jek6ofucneoe63348844v0kgoq2v.apps.googleusercontent.com"; // Your Client ID

const AppRoutes = () => {
    const { user, loading, firebaseUser } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // This useEffect handles automatic redirection after login
    useEffect(() => {
        if (!loading && firebaseUser) { // If user is logged in and auth check is complete
            const from = location.state?.from || null;
            const currentPath = location.pathname;

            if (user?.role === 'admin') {
                // Navigate to /admin (which is index for AdminLayout) only if not already there
                if (currentPath !== '/admin' && !currentPath.startsWith('/admin/')) { // Check if not already in admin section
                    navigate('/admin', { replace: true });
                } else if (currentPath === '/admin/dashboard') { // If explicitly /admin/dashboard, redirect to /admin
                    navigate('/admin', { replace: true });
                }
            } else if (from) {
                // Regular users go back to the page they were trying to access
                if (currentPath !== from) {
                    navigate(from, { replace: true, state: {} });
                }
            } else {
                // Regular users go to their default dashboard
                if (currentPath !== '/dashboard') {
                    navigate('/dashboard', { replace: true });
                }
            }
        }
    }, [firebaseUser, user, loading, navigate, location.state, location.pathname]);

    return (
        <Routes>
            {/* Main Layout Route: This wraps the entire app, providing Navbar etc. */}
            <Route path="/" element={<Layout />}>
                
                {/* Publicly Accessible Pages */}
                <Route index element={<HomePage />} />
                <Route path="browse" element={<BrowsePage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="forgot-password" element={<ForgotPasswordPage />} />
                <Route path="reset-password/:token" element={<ResetPasswordPage />} />
                <Route path="books/:id" element={<BookDetailPage />} />
                
                {/* --- User-Only Protected Pages --- */}
                <Route path="dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
                <Route path="my-books" element={<ProtectedRoute><h1>My Books Page (Coming Soon)</h1></ProtectedRoute>} />
                <Route path="profile" element={<ProtectedRoute><h1>User Profile Page (Coming Soon)</h1></ProtectedRoute>} />
                
                {/* --- Admin-Only Protected Pages (using simplified AdminLayout) --- */}
                {/* Parent route for all admin pages. AdminLayout will handle the sidebar and render children via <Outlet /> */}
                <Route path="admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
                    {/* Nested routes are rendered by <Outlet /> in AdminLayout */}
                    <Route index element={<AdminDashboardPage />} /> {/* /admin path renders dashboard */}
                    <Route path="dashboard" element={<Navigate to="/admin" replace />} /> {/* Redirects /admin/dashboard to /admin */}

                    {/* Simplified child content for debugging */}
                    <Route path="books" element={<AdminBookListPage />} />
                    <Route path="add-book" element={<AdminAddBookPage />} />
                    <Route path="edit-book/:id" element={<AdminEditBookPage />} />
                    <Route path="orders" element={<AdminOrdersPage />} />
                    <Route path="users" element={<AdminUsersPage />} />
                    <Route path="analytics" element={<h1>Admin Analytics Page (Coming Soon)</h1>} />
                    <Route path="settings" element={<h1>Admin Settings Page (Coming Soon)</h1>} />
                </Route>
                
                {/* Catch-all 404 Page */}
                <Route path="*" element={<h1>404: Page Not Found</h1>} />
            </Route>
        </Routes>
    );
};

function App() {
    return (
        <GoogleOAuthProvider clientId={googleClientId}> 
            <AuthProvider>
                <Router>
                    <AppRoutes />
                </Router>
            </AuthProvider>
        </GoogleOAuthProvider>
    );
}

export default App;