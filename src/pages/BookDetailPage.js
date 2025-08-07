import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './BookDetailPage.css';
import { getBookById } from '../firebase/firestoreService';

const BookDetailPage = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();
    const { user, loading: authLoading } = useAuth();

    useEffect(() => {
        const fetchBookFromFirestore = async () => {
            try {
                const data = await getBookById(id);
                setBook(data);
            } catch (err) {
                setError(err.message);
                console.error("Error fetching book details from Firestore:", err);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchBookFromFirestore();
        } else {
            setError('No book ID provided.');
            setLoading(false);
        }
    }, [id]);

    const handleReadNow = () => {
        if (authLoading) {
            return;
        }

        if (!user) {
            alert('Please log in to read this book.');
            navigate('/login', { state: { from: location.pathname } });
        } else {
            if (book.pdfUrl) {
                window.open(book.pdfUrl, '_blank');
            } else {
                alert('PDF not available for this book.');
            }
        }
    };

    if (loading || authLoading) return <div className="message-text">Loading book details...</div>;
    if (error) return <div className="message-text" style={{ color: 'red' }}>Error: {error}</div>;
    if (!book) return <div className="message-text">Book not found.</div>;

    return (
        <div className="book-detail-container">
            <button onClick={() => navigate(-1)} className="back-button">
                &larr; Back to Library
            </button>
            <div className="book-details-content">
                <div className="cover-image-container">
                    <img src={book.coverImageUrl} alt={book.title} className="cover-image" />
                </div>
                <div className="info-container">
            <h1 className="book-title">{book?.title}</h1> {/* Add ?. */}
            <h2 className="book-author">by {book?.author}</h2> {/* Add ?. */}
            <p className="book-genre">Genre: {book?.genre}</p> {/* Add ?. */}
            {book?.publishedYear && <p className="book-year">Published: {book.publishedYear}</p>} {/* Add ?. */}
            <p className="book-description">{book?.description}</p> {/* Add ?. */}

                    <div className="action-buttons">
                                        {book?.isExclusive ? (
                            <button className="action-button purchase-button">
                                Purchase for ${book.price ? book.price.toFixed(2) : 'N/A'}
                            </button>
                        ) : (
                            <button 
                                className="action-button read-button" 
                                onClick={handleReadNow}
                            >
                                Read Now (Free)
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetailPage;
