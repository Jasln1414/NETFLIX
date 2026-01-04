import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from "firebase/auth";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Optional for default styling

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCccWJR-wJqwy08eagAUxTE5UVMGpgvMls",
    authDomain: "netflix-clone-18d5f.firebaseapp.com",
    projectId: "netflix-clone-18d5f",
    storageBucket: "netflix-clone-18d5f.firebasestorage.app",
    messagingSenderId: "570595436026",
    appId: "1:570595436026:web:424a711a92f84b3cbd3043",
    measurementId: "G-SHGXBQSHEB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

// Regex for email and password validation
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,20}$/;

// Signup Function with regex validation
const signup = async (name, email, password) => {
    try {
        // Basic validation for inputs
        if (!email || !password || !name) {
            alert("Name, email, and password are required.");
            return;
        }

        // Email validation
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Password validation (minimum 6 characters, 1 uppercase, 1 number, 1 special character)
        if (!passwordRegex.test(password)) {
            alert("Password must be 6-20 characters long, with at least 1 uppercase letter, 1 number, and 1 special character.");
            return;
        }

        // Create user with email and password
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;

        // Add user details to Firestore
        await addDoc(collection(db, "users"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        });

        console.log("User signed up successfully:", user);
    } catch (error) {
        console.error("Signup Error:", error.message);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
};

// Login Function with email validation
const login = async (email, password) => {
    try {
        // Check for empty fields
        if (!email || !password) {
            alert("Email and password are required.");
            return;
        }

        // Email validation
        if (!emailRegex.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        console.log("Attempting to login with:", email, password);

        // Sign in with email and password
        const res = await signInWithEmailAndPassword(auth, email, password);
        console.log("User logged in successfully:", res.user);
    } catch (error) {
        if (error.code === "auth/user-not-found") {
            alert("No user found with this email.");
        } else if (error.code === "auth/wrong-password") {
            alert("Incorrect password.");
        } else {
            console.error("Login Error:", error.message);
            toast.error(error.code.split('/')[1].split('-').join(" "));
        }
    }
};

// Logout Function
const logout = async () => {
    try {
        await signOut(auth);
        console.log("User logged out successfully.");
    } catch (error) {
        console.error("Logout Error:", error.message);
        alert(error.message);
    }
};

// Export functions for usage in other parts of the app
export { auth, db, login, signup, logout };
