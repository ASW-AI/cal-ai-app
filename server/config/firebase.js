// ──────────────────────────────────────────────
// Firebase Admin SDK Configuration
// ──────────────────────────────────────────────
const admin = require('firebase-admin');
const path = require('path');

let db;

function initializeFirebase() {
  try {
    let serviceAccount;

    // Option 1: JSON string in environment variable (for cloud deployment)
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
      console.log('📦 Using Firebase credentials from environment variable');
    }
    // Option 2: File path (for local development)
    else {
      const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT || './firebase-service-account.json';
      const resolvedPath = path.resolve(serviceAccountPath);
      serviceAccount = require(resolvedPath);
      console.log('📦 Using Firebase credentials from file');
    }

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    db = admin.firestore();
    console.log('✅ Firebase Firestore connected');
    return db;
  } catch (error) {
    console.error('❌ Firebase initialization failed:', error.message);
    console.warn('⚠️  Running without Firestore — logs will not be persisted.');
    return null;
  }
}

function getDb() {
  return db;
}

module.exports = { initializeFirebase, getDb };
