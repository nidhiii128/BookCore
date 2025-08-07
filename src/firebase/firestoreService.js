// src/firebase/firestoreService.js - FINAL CODE (All Exports/Imports Corrected)

import { 
    collection, doc, getDocs, getDoc, updateDoc, deleteDoc, // addDoc, updateDoc, deleteDoc are used
    query, limit, setDoc, // setDoc is used
    arrayRemove, arrayUnion, // arrayRemove, arrayUnion are used
    orderBy, startAt, endAt // orderBy, startAt, endAt are used
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from '../firebaseConfig';

// --- BOOKS COLLECTION ---
const booksCollectionRef = collection(db, "books");

export const getBooks = async (limitCount = 0) => {
    let booksQuery = booksCollectionRef;
    if (limitCount > 0) {
        booksQuery = query(booksCollectionRef, limit(limitCount));
    }
    const snapshot = await getDocs(booksQuery);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getBookById = async (id) => {
    const docRef = doc(db, "books", id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
    } else {
        throw new Error("Book not found.");
    }
};

export const addBook = async (bookData, coverFile, pdfFile) => {
    let coverImageUrl = '';
    let pdfUrl = '';

    if (coverFile) {
        const coverRef = ref(storage, `book_covers/${coverFile.name + '_' + Date.now()}`);
        await uploadBytes(coverRef, coverFile);
        coverImageUrl = await getDownloadURL(coverRef);
    }

    if (pdfFile) {
        const pdfRef = ref(storage, `book_pdfs/${pdfFile.name + '_' + Date.now()}`);
        await uploadBytes(pdfRef, pdfFile);
        pdfUrl = await getDownloadURL(pdfRef);
    }

    const newBookRef = doc(booksCollectionRef);
    await setDoc(newBookRef, {
    ...bookData,
    coverImageUrl,
    pdfUrl,
    title_lower: bookData.title.toLowerCase(), // NEW
    author_lower: bookData.author.toLowerCase(), // NEW
    genre_lower: bookData.genre.toLowerCase(), // NEW
    createdAt: new Date(),
    updatedAt: new Date(),
});
    return { id: newBookRef.id, ...bookData, coverImageUrl, pdfUrl };
};

export const updateBook = async (id, bookData, coverFile, pdfFile) => {
    const docRef = doc(db, "books", id);
let updatedData = {
    ...bookData,
    updatedAt: new Date(),
    title_lower: bookData.title.toLowerCase(), // NEW
    author_lower: bookData.author.toLowerCase(), // NEW
    genre_lower: bookData.genre.toLowerCase(), // NEW
};
await updateDoc(docRef, updatedData);

    if (coverFile) {
        const coverRef = ref(storage, `book_covers/${coverFile.name + '_' + Date.now()}`);
        await uploadBytes(coverRef, coverFile);
        updatedData.coverImageUrl = await getDownloadURL(coverRef);
    }

    if (pdfFile) {
        const pdfRef = ref(storage, `book_pdfs/${pdfFile.name + '_' + Date.now()}`);
        await uploadBytes(pdfRef, pdfFile);
        updatedData.pdfUrl = await getDownloadURL(pdfRef);
    }

    await updateDoc(docRef, updatedData);
    return { id, ...updatedData };
};

export const deleteBook = async (id) => {
    const docRef = doc(db, "books", id);
    await deleteDoc(docRef);
};

// In src/firebase/firestoreService.js - Update searchBooks to use lowercase fields

export const searchBooks = async (searchTerm, limitCount = 5) => {
    if (!searchTerm) return [];

    const lowerCaseSearchTerm = searchTerm.toLowerCase().trim(); // Ensure search term is lowercased and trimmed
    
    // IMPORTANT: These queries now target the new _lower fields
    // You MUST create single-field indexes for title_lower, author_lower, genre_lower in Firebase Console
    const titleQuery = query(
        booksCollectionRef,
        orderBy('title_lower'), // Order by lowercase field
        startAt(lowerCaseSearchTerm),
        endAt(lowerCaseSearchTerm + '\uf8ff'),
        limit(limitCount)
    );
    const authorQuery = query(
        booksCollectionRef,
        orderBy('author_lower'), // Order by lowercase field
        startAt(lowerCaseSearchTerm),
        endAt(lowerCaseSearchTerm + '\uf8ff'),
        limit(limitCount)
    );
    const genreQuery = query(
        booksCollectionRef,
        orderBy('genre_lower'), // Order by lowercase field
        startAt(lowerCaseSearchTerm),
        endAt(lowerCaseSearchTerm + '\uf8ff'),
        limit(limitCount)
    );

    const [titleSnapshot, authorSnapshot, genreSnapshot] = await Promise.all([
        getDocs(titleQuery),
        getDocs(authorQuery),
        getDocs(genreQuery)
    ]);

    const resultsMap = new Map(); // Use Map to store unique results
    titleSnapshot.docs.forEach(doc => resultsMap.set(doc.id, { id: doc.id, ...doc.data() }));
    authorSnapshot.docs.forEach(doc => resultsMap.set(doc.id, { id: doc.id, ...doc.data() }));
    genreSnapshot.docs.forEach(doc => resultsMap.set(doc.id, { id: doc.id, ...doc.data() }));
    
    return Array.from(resultsMap.values());
};

// --- USERS COLLECTION ---
const usersCollectionRef = collection(db, "users");

export const getAllUsers = async () => {
    const snapshot = await getDocs(usersCollectionRef);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const deleteUserFromFirestore = async (uid) => {
    const userDocRef = doc(db, "users", uid);
    await deleteDoc(userDocRef);
};

// --- ORDERS COLLECTION ---
const ordersCollectionRef = collection(db, "orders");

export const getOrders = async () => {
    const snapshot = await getDocs(ordersCollectionRef);
    const orders = [];
    for (const orderDoc of snapshot.docs) {
        const orderData = orderDoc.data();
        let user = null;
        let book = null;

        if (orderData.user && orderData.user.get) {
            const userSnap = await getDoc(orderData.user);
            if (userSnap.exists()) user = { id: userSnap.id, ...userSnap.data() };
        }
        if (orderData.book && orderData.book.get) {
            const bookSnap = await getDoc(orderData.book);
            if (bookSnap.exists()) book = { id: bookSnap.id, ...bookSnap.data() };
        }
        orders.push({ id: orderDoc.id, ...orderData, user, book });
    }
    return orders;
};

export const addOrder = async (orderData) => {
    const userIdRef = doc(db, "users", orderData.userId);
    const bookIdRef = doc(db, "books", orderData.bookId);

    const newOrderRef = doc(ordersCollectionRef);
    await setDoc(newOrderRef, {
        user: userIdRef,
        book: bookIdRef,
        orderType: orderData.orderType,
        status: orderData.status || 'pending',
        orderDate: new Date(),
        amountPaid: orderData.amountPaid || 0,
        dueDate: orderData.dueDate || null,
    });
    return { id: newOrderRef.id, ...orderData };
};

export const updateOrderStatus = async (orderId, status, adminId, userId, bookId, notes = null) => {
    const orderRef = doc(db, "orders", orderId);
    const orderDoc = await orderRef.get();
    if (!orderDoc.exists()) {
        throw new Error("Order not found.");
    }
    const orderData = orderDoc.data();

    let updateFields = {
        status: status,
        acceptanceDate: new Date(),
        notes: notes,
    };
    if (status === 'accepted') {
        updateFields.acceptedBy = doc(db, `users/${adminId}`);
    }

    await updateDoc(orderRef, updateFields);

    if (status === 'accepted') {
        const userDocRef = doc(db, "users", userId);
        const userDocSnap = await userDocRef.get();
        const userData = userDocSnap.data();

        const bookRef = doc(db, "books", bookId);

        const existingBorrowedEntry = userData.borrowedBooks.find(item =>
            item.book.id === bookId && (!item.returnDate || item.returnDate === null)
        );
        
        if (!existingBorrowedEntry) {
            const borrowedBookEntry = {
                book: bookRef,
                borrowDate: orderData.orderDate,
                dueDate: orderData.dueDate || null,
                readingProgress: 0,
                lastReadPage: 0,
            };
            await updateDoc(userDocRef, {
                borrowedBooks: arrayUnion(borrowedBookEntry)
            });
            console.log(`Firestore: Book ${bookId} added to user ${userId}'s borrowedBooks.`);
        } else {
            console.log(`Firestore: Book ${bookId} already in user ${userId}'s borrowedBooks, skipping addition.`);
        }
    }
};

// --- NEW EXPORT: markBookAsReturned ---
export const markBookAsReturned = async (userId, bookId, borrowedDate) => { // <-- EXPORT THIS
    const userDocRef = doc(db, "users", userId);
    const userDocSnap = await getDoc(userDocRef);

    if (!userDocSnap.exists()) {
        throw new Error("User not found.");
    }

    const userData = userDocSnap.data();
    const borrowedBooks = userData.borrowedBooks || [];

    const itemToUpdate = borrowedBooks.find(
        item => item.book.id === bookId && item.borrowDate.toDate().getTime() === borrowedDate.toDate().getTime()
    );

    if (!itemToUpdate) {
        throw new Error("Borrowed book entry not found for this user.");
    }

    const updatedItem = {
        ...itemToUpdate,
        returnDate: new Date(),
        readingProgress: 100
    };

    await updateDoc(userDocRef, {
        borrowedBooks: arrayRemove(itemToUpdate)
    });
    await updateDoc(userDocRef, {
        borrowedBooks: arrayUnion(updatedItem)
    });

    const newTotalBooksRead = (userData.totalBooksRead || 0) + 1;
    await updateDoc(userDocRef, {
        totalBooksRead: newTotalBooksRead,
    });
};