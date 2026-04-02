// ============================================
// 🔥 FIREBASE CONFIGURATION
// ============================================
// Replace the values below with YOUR Firebase project config.
// Go to: Firebase Console → Project Settings → General → Your apps → Web app

const firebaseConfig = {
  apiKey: "AIzaSyCzCegBYeuHI8iiwbTW5gSdTdPedolIW2U",
  authDomain: "sktc-dc2e2.firebaseapp.com",
  databaseURL: "https://sktc-dc2e2-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sktc-dc2e2",
  storageBucket: "sktc-dc2e2.firebasestorage.app",
  messagingSenderId: "572422226934",
  appId: "1:572422226934:web:b02b9cd9bcf0ec6e433dd7",
  measurementId: "G-2G0TSYNDKF"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();

// Optional: always prompt account chooser
provider.setCustomParameters({
    prompt: 'select_account'
});