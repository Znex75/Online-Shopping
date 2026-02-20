import { auth } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const statusEl = document.getElementById("logout-status");

  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      if (statusEl) {
        statusEl.textContent = "You are already logged out.";
      }
      return;
    }

    try {
      await signOut(auth);
      if (statusEl) {
        statusEl.textContent = "You have been successfully logged out.";
      }
    } catch (error) {
      if (statusEl) {
        statusEl.textContent = "Logout failed. Please try again.";
      }
      alert(error.message || "Logout failed.");
    }
  });
});
