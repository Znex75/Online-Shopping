import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXVZiPV12QICagxo-REZMrWSfbX7yRpEg",
  authDomain: "my-online-shopping-app-4770d.firebaseapp.com",
  projectId: "my-online-shopping-app-4770d",
  storageBucket: "my-online-shopping-app-4770d.firebasestorage.app",
  messagingSenderId: "551050208445",
  appId: "1:551050208445:web:0eeca3f509fe4d66e0c3d4",
  measurementId: "G-7W4H3SFBC9"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let analytics = null;
try {
  analytics = getAnalytics(app);
} catch (error) {
  // Analytics may be unavailable outside supported environments.
}

export { app, auth, analytics };
