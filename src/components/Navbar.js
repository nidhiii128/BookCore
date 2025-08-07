import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <nav className="navbar">
            <NavLink to="/" className="navbar-logo">
                BookCore 📚
            </NavLink>

            <div className="navbar-search-placeholder">
                {/* Future: We will add the real search bar here */}
            </div>

            <div className="navbar-links">
                {/* These links are always visible for all users/guests */}
                <NavLink to="/">Home</NavLink>
                <NavLink to="/browse">Browse Books</NavLink>

                {user ? (
                    <>
                        {user.role === 'admin' ? ( // Admin specific links
                            <>
                                <NavLink to="/admin/dashboard">Admin Dashboard</NavLink>
                                <NavLink to="/admin/books">Manage Books</NavLink>
                                <NavLink to="/admin/orders">Orders</NavLink>
                                <NavLink to="/admin/users">Users</NavLink>
                                {/* Removed Messages/Analytics/Settings from Navbar for simplicity */}
                            </>
                        ) : ( // Regular user links
                            <>
                                <NavLink to="/dashboard">My Dashboard</NavLink>
                                {/* Future: <NavLink to="/my-books">My Books</NavLink> */}
                                {/* Future: <NavLink to="/profile">Profile</NavLink> */}
                            </>
                        )}
                        <button onClick={logout} className="logout-button">Logout</button>
                    </>
                ) : (
                    <NavLink to="/login" className="login-button">Login / Sign Up</NavLink>
                )}
                <label className="theme-switch">
                    <input type="checkbox" checked={isDarkMode} onChange={toggleTheme} />
                    <span className="slider"></span>
                </label>
            </div>
        </nav>
    );
};

export default Navbar;