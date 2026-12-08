
import { auth, db } from "./firebase-config.js";

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// STUDENT REGISTRATION
export async function registerStudent(name, email, password) {
    try {
        // Create student account
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        // Save student's name in Firebase Authentication
        await updateProfile(user, {
            displayName: name
        });

        // Save student profile in Firestore
        await setDoc(doc(db, "users", user.uid), {
            name: name,
            email: email,
            createdAt: serverTimestamp()
        });

        return user;

    } catch (error) {
        throw new Error(getFriendlyError(error.code));
    }
}

// STUDENT LOGIN
export async function loginStudent(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        return userCredential.user;

    } catch (error) {
        throw new Error(getFriendlyError(error.code));
    }
}

// STUDENT LOGOUT
export async function logoutStudent() {
    await signOut(auth);
}

// USER-FRIENDLY ERROR MESSAGES
function getFriendlyError(code) {
    const errors = {
        "auth/email-already-in-use": "This email is already registered.",
        "auth/invalid-email": "Please enter a valid email address.",
        "auth/weak-password": "Password must be at least 6 characters.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/user-not-found": "No account found with this email.",
        "auth/wrong-password": "Incorrect password.",
        "auth/too-many-requests": "Too many attempts. Please try again later.",
        "auth/network-request-failed": "Please check your internet connection."
    };

    return errors[code] || "Something went wrong. Please try again.";
}
