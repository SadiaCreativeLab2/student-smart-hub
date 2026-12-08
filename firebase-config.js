
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Your Firebase project configuration
const firebaseConfig = {
    apiKey: "AIzaSyDq90hGfUZjlp65d-zC2H2f5zPWjeuK7wA",
    authDomain: "smart-student-hub-b9361.firebaseapp.com",
    projectId: "smart-student-hub-b9361",
    storageBucket: "smart-student-hub-b9361.firebasestorage.app",
    messagingSenderId: "550042019421",
    appId: "1:550042019421:web:a0cee43e46716d56af0fb4",
    measurementId: "G-WEB006SFVW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore Database
const db = getFirestore(app);

// Export Firebase services
export { app, auth, db };
