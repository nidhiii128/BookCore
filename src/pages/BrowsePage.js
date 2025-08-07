import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getBooks } from '../firebase/firestoreService';

const BrowsePage = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooksFromFirestore = async () => {
            try {
                const data = await getBooks();
                setBooks(data);
            } catch (err) {
                setError(err.message);
                console.error("Failed to fetch books for browse page from Firestore:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBooksFromFirestore();
    }, []);

    if (loading) return <p style={{textAlign: 'center', padding: '5rem', fontSize: '1.5rem'}}>Loading the full collection...</p>;
    if (error) return <p style={{textAlign: 'center', color: 'red', padding: '5rem', fontSize: '1.5rem'}}>Error: {error}</p>;
    if (books.length === 0) return <p style={{textAlign: 'center', padding: '5rem', fontSize: '1.5rem'}}>No books found in the library. Please add some!</p>;


    return (
        <div className="library-section">
            <h1 className="section-title">All Books in Our Collection</h1>
            <div className="book-grid">
                {books.map(book => (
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
        </div>
    );
};

export default BrowsePage;