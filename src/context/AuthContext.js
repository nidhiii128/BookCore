import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged, 
    GoogleAuthProvider, 
    signInWithPopup,
    sendPasswordResetEmail 
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from '../firebaseConfig';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Firebase Auth user object (raw from Firebase)
    const [appUser, setAppUser] = useState(null); // Our custom user object (with role from Firestore)
    const [loading, setLoading] = useState(true); // Initial loading state for auth check

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
            if (firebaseUser) {
                // User is signed in with Firebase Auth
                // Now fetch our custom user data (like role) from Firestore
                const userDocRef = doc(db, "users", firebaseUser.uid);
                const userDocSnap = await getDoc(userDocRef);

                let customUserData;
                if (userDocSnap.exists()) {
                    customUserData = userDocSnap.data();
                    console.log("AuthContext: Custom user data from Firestore:", customUserData);
                } else {
                    // This handles new registrations (email/password) or first-time Google logins
                    // where user data (like role) hasn't been written to Firestore yet.
                    customUserData = {
                        uid: firebaseUser.uid,
                        email: firebaseUser.email,
                        name: firebaseUser.displayName || firebaseUser.email.split('@')[0], // Use displayName for Google, or derive
                        picture: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${firebaseUser.displayName || firebaseUser.email.split('@')[0]}&background=random`,
                        role: 'student', // Default new users to student role
                        createdAt: new Date(),
                    };
                    // Save this default data to Firestore
                    await setDoc(userDocRef, customUserData);
                    console.log("AuthContext: New user data saved to Firestore:", customUserData);
                }
                setAppUser({ ...customUserData, firebaseUserUid: firebaseUser.uid }); // Store our custom user data
                setUser(firebaseUser); // Store Firebase's raw user object
                console.log("AuthContext: Firebase user signed in:", firebaseUser.email);
            } else {
                // User is signed out
                setUser(null);
                setAppUser(null);
                console.log("AuthContext: Firebase user signed out.");
            }
            setLoading(false); // Auth check complete
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, []);

    const register = useCallback(async (email, password, firstName, lastName, mobile, address) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const firebaseUser = userCredential.user;

            // Save additional user data (including new fields) to Firestore
            await setDoc(doc(db, "users", firebaseUser.uid), {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                firstName: firstName,
                lastName: lastName,
                name: `${firstName} ${lastName}`.trim(), // Combined name
                picture: `https://ui-avatars.com/api/?name=${firstName}+${lastName}&background=random`,
                mobile: mobile,
                address: address,
                role: 'student', // Default role for new registrations
                createdAt: new Date(),
            });
            console.log("AuthContext: User registered and data saved to Firestore:", firebaseUser.email);
            return userCredential;
        } catch (error) {
            console.error("AuthContext: Registration error:", error.code, error.message);
            throw error;
        }
    }, []);

    const login = useCallback(async (email, password) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("AuthContext: User logged in via email/password:", userCredential.user.email);
            return userCredential;
        } catch (error) {
            console.error("AuthContext: Login error:", error.code, error.message);
            throw error;
        }
    }, []);

    const loginWithGoogle = useCallback(async () => {
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            console.log("AuthContext: User logged in via Google:", result.user.email);
            return result;
        } catch (error) {
            console.error("AuthContext: Google login error:", error.code, error.message);
            throw error;
        }
    }, []);

    const logout = useCallback(async () => {
        try {
            await signOut(auth);
            console.log("AuthContext: User logged out.");
        } catch (error) {
            console.error("AuthContext: Logout error:", error.code, error.message);
            throw error;
        }
    }, []);

    const resetPassword = useCallback(async (email) => {
        try {
            await sendPasswordResetEmail(auth, email);
            console.log("AuthContext: Password reset email sent to:", email);
            return true;
        } catch (error) {
            console.error("AuthContext: Password reset error:", error.code, error.message);
            throw error;
        }
    }, []);

    const value = {
        user: appUser,
        firebaseUser: user,
        loading,
        register,
        login,
        loginWithGoogle,
        logout,
        resetPassword,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};