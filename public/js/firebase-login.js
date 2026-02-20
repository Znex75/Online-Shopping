import { auth } from "./firebase-config.js";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

document.addEventListener("DOMContentLoaded", () => {
  const togglePasswordBtn = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");
  const form = document.querySelector(".login-form");
  const rememberMe = document.getElementById("rememberMe");

  if (togglePasswordBtn && passwordInput) {
    togglePasswordBtn.addEventListener("click", () => {
      const icon = togglePasswordBtn.querySelector("i");
      const showPassword = passwordInput.type === "password";
      passwordInput.type = showPassword ? "text" : "password";
      if (icon) {
        icon.classList.toggle("fa-eye", !showPassword);
        icon.classList.toggle("fa-eye-slash", showPassword);
      }
    });
  }

  onAuthStateChanged(auth, (user) => {
    if (user) {
      window.location.href = "index.html";
    }
  });

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const password = passwordInput?.value || "";
    const submitButton = form.querySelector('button[type="submit"]');

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    if (submitButton) submitButton.disabled = true;

    try {
      await setPersistence(
        auth,
        rememberMe?.checked ? browserLocalPersistence : browserSessionPersistence
      );
      await signInWithEmailAndPassword(auth, email, password);
      window.location.href = "index.html";
    } catch (error) {
      alert(error.message || "Login failed. Please try again.");
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
});
