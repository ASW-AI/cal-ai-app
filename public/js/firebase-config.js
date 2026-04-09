// ──────────────────────────────────────────────
// Firebase Client Configuration
// ──────────────────────────────────────────────
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB44qnZJh8G5nH3zVrIoNlQD1BV-ak0tQU",
  authDomain: "indian-cal-ai.firebaseapp.com",
  projectId: "indian-cal-ai",
  storageBucket: "indian-cal-ai.firebasestorage.app",
  messagingSenderId: "673703675703",
  appId: "1:673703675703:web:1fc48e0116b606a4cdbcb2",
  measurementId: "G-FT2BV91B2E"
};

// Initialize Firebase
firebase.initializeApp(FIREBASE_CONFIG);
const auth = firebase.auth();

// Configure Google provider
const googleProvider = new firebase.auth.GoogleAuthProvider();
googleProvider.addScope('email');
googleProvider.addScope('profile');
