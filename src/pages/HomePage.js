// src/pages/HomePage.js - Live Search Integration (with dedicated CSS)

import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
    BsLightningChargeFill, BsCartCheckFill, BsHeadset, BsPeopleFill,
    BsShieldLockFill, BsLaptop, BsLightbulb, BsGraphUpArrow
} from 'react-icons/bs';
import './HomePage.css'; // Existing global homepage styles
import './HomePageSearch.css'; // <-- NEW IMPORT: For search dropdown styles
import { getBooks, searchBooks } from '../firebase/firestoreService';

const featuresData = [
    { icon: <BsLightningChargeFill />, title: "Instant Book Borrowing", text: "Access and borrow books from our vast digital library in a single click." },
    { icon: <BsCartCheckFill />, title: "Easy Purchase", text: "Own your favorite books forever with our seamless and secure purchase options." },
    { icon: <BsHeadset />, title: "24x7 Service Access", text: "Our library never closes. Read anytime, anywhere, on your schedule." },
    { icon: <BsPeopleFill />, title: "Community Reviews", text: "Engage with fellow readers, share insights, and find your next book." },
    { icon: <BsShieldLockFill />, title: "Secure & Private", text: "Your reading data is yours alone. We prioritize your privacy with top-tier security." },
    { icon: <BsLaptop />, title: "Multi-device Sync", text: "Start reading on your tablet and continue on your phone. Your progress is always saved." },
    { icon: <BsLightbulb />, title: "Smart Recommendations", text: "Get personalized book suggestions powered by AI that match your interests." },
    { icon: <BsGraphUpArrow />, title: "Reading Analytics", text: "Track your reading time, pace, and preferences to improve your habits." },
];

const HomePage = () => {
    const [allBooks, setAllBooks] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [visibleRecs, setVisibleRecs] = useState(0);
    const [filteredBooks, setFilteredBooks] = useState([]); // For genre filter
    const [activeGenre, setActiveGenre] = useState('All Genres');
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState(''); // State for search input
    const [searchResults, setSearchResults] = useState([]); // State for live search results
    const [searchLoading, setSearchLoading] = useState(false); // State for search loading

    const genres = ['All Genres', 'Thriller', 'Kids', 'Sci-fi', 'Fantasy', 'Dystopian', 'Cyberpunk', 'Romance', 'History', 'Biography', "Children's", 'Young Adult', 'Self-Help', 'Psychology', 'Classic', 'Finance', 'Business', 'Dark Fantasy', 'Historical Fiction', 'Literary Fiction', "Children's Fantasy", 'Memoir', 'Short Stories', 'Poetry']; // Expanded genres

    // Fetch all books for homepage/browse
    useEffect(() => {
        const fetchBooksFromFirestore = async () => {
            try {
                const data = await getBooks(10);
                setAllBooks(data);
                setFilteredBooks(data);
                setRecommendations(data.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch featured books from Firestore:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBooksFromFirestore();
    }, []);

    // Effect for pulsating recommendations animation
    useEffect(() => {
        if (recommendations.length > 0) {
            const timer = setInterval(() => {
                setVisibleRecs(prev => {
                    if (prev < recommendations.length) return prev + 1;
                    clearInterval(timer);
                    return prev;
                });
            }, 300);
            return () => clearInterval(timer);
        }
    }, [recommendations]);

    // Effect for genre filtering
    useEffect(() => {
        if (activeGenre === 'All Genres') {
            setFilteredBooks(allBooks);
        } else {
            const filtered = allBooks.filter(book => book.genre.toLowerCase() === activeGenre.toLowerCase());
            setFilteredBooks(filtered);
        }
    }, [activeGenre, allBooks]);

    // Live Search Effect (debounced)
    const handleSearch = useCallback(async () => {
        if (searchTerm.trim() === '') {
            setSearchResults([]);
            setSearchLoading(false);
            return;
        }
        setSearchLoading(true);
        try {
            const results = await searchBooks(searchTerm);
            setSearchResults(results);
        } catch (error) {
            console.error("Error during live search:", error);
            setSearchResults([]);
        } finally {
            setSearchLoading(false);
        }
    }, [searchTerm]);

    // Debounce search input
    useEffect(() => {
        const handler = setTimeout(() => {
            handleSearch();
        }, 500);
        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm, handleSearch]);

    const onSearchButtonClick = (e) => {
        e.preventDefault();
        handleSearch(); // Trigger immediate search
    };

    const staffPick = allBooks.length > 0 ? allBooks[0] : null;

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '5rem', fontSize: '1.5rem' }}>Loading BookCore...</div>;
    }

    return (
        <div className="homepage-container">
            {staffPick && (
                <section className="hero-search-section">
                    <p className="hero-tag">Staff Pick of the Week</p>
                    <h1 className="hero-title">{staffPick.title}</h1>
                    <p className="hero-description">{staffPick.description}</p>
                    <Link to={`/books/${staffPick.id}`} className="hero-button">Read Now</Link>
                    
                    {/* Search Bar Container (position: relative for dropdown) */}
                    <div className="search-bar-container" style={{ position: 'relative' }}> 
                        <input 
                            type="text" 
                            className="search-input" 
                            placeholder="AI-powered search for books, authors, or genres..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {/* Removed voice search button */}
                        <button className="search-btn" onClick={onSearchButtonClick}>Search</button>

                        {/* Live search results dropdown */}
                        {searchTerm.length > 0 && (
                            <div className="search-results-container"> {/* Use new CSS class */}
                                {searchLoading && <p className="search-message">Searching...</p>}
                                {!searchLoading && searchResults.length === 0 && <p className="search-message">No results found.</p>}
                                {searchResults.map(book => (
                                    <Link to={`/books/${book.id}`} key={book.id} className="search-result-item">
                                        <img src={book.coverImageUrl} alt={book.title} className="search-result-image" />
                                        <div className="search-result-details">
                                            <h4>{book.title}</h4>
                                            <p>{book.author}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}

            <section className="recommendation-section">
                <h2 className="section-title">Fresh Recommendations For You</h2>
                <div className="pulsating-books-container">
                    {recommendations.slice(0, visibleRecs).map((book, index) => (
                        <div key={book.id} className={`pulsating-book ${index === visibleRecs - 1 ? 'animate-pulse' : ''}`}>
                            <Link to={`/books/${book.id}`}>
                                <img src={book.coverImageUrl} alt={book.title} />
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="library-section">
                <div className="filter-controls">
                    <div className="genre-filters">
                        {genres.map(genre => (
                            <button key={genre} className={`genre-btn ${activeGenre === genre ? 'active' : ''}`} onClick={() => setActiveGenre(genre)}>
                                {genre}
                            </button>
                        ))}
                    </div>
                    <div className="sort-toggle">
                        <select>
                            <option>Popular</option>
                            <option>Newest</option>
                            <option>Top Rated</option>
                        </select>
                    </div>
                </div>
                <div className="book-grid">
                    {filteredBooks.map(book => (
                        <Link to={`/books/${book.id}`} key={book.id} className="book-card">
                            <img src={book.coverImageUrl} alt={book.title} />
                            <div className="book-card-content">
                                <h3 className="book-card-title">{book.title}</h3>
                                <p className="book-card-author">{book.author}</p>
                                {book.isExclusive && <p style={{fontSize: '0.9rem', color: 'var(--color-primary)'}}>Price: ${book.price.toFixed(2)}</p>}
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
            
            <section className="features-section">
                <h2 className="section-title">Why Choose BookCore?</h2>
                <div className="features-grid">
                    {featuresData.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3>{feature.title}</h3>
                            <p>{feature.text}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

// Removed inline styles for search results container as they are now in HomePageSearch.css
// const styles = { ... }

export default HomePage;