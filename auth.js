// ================= FIREBASE =================
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCB-t-mronVAxQqnZ-2gpU0jQ38GO3Qkz4",
  authDomain: "kings-homes.firebaseapp.com",
  projectId: "kings-homes",
  storageBucket: "kings-homes.firebasestorage.app",
  messagingSenderId: "968674452560",
  appId: "1:968674452560:web:b4298a700f9e255e7c5d55"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ================= ELEMENTS =================
const form = document.getElementById("form");
const firstname = document.getElementById("firstname-input");
const lastname = document.getElementById("lastname-input");
const email = document.getElementById("email-input");
const password = document.getElementById("password-input");
const repeatPassword = document.getElementById("repeat-password-input");
const errorMsg = document.getElementById("error-message");
const socialBtns = document.querySelectorAll(".social-btn");

const isSignup = !!repeatPassword;

// ================= FORM SUBMIT =================
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorMsg.textContent = "";

  let errors = [];

  try {
    if (isSignup) {
      await createUserWithEmailAndPassword(auth, email.value, password.value);
      window.location.href = "Dashboard.html";
    } else {
      await signInWithEmailAndPassword(auth, email.value, password.value);
      window.location.href = "Dashboard.html";
    }
  } catch (err) {
    const errorCode = err.code;

    if (isSignup) {
      // Custom messages for the SIGN UP page
      switch (errorCode) {
        case 'auth/email-already-in-use':
          errorMsg.textContent = "This email is already registered. Try logging in instead.";
          break;
        case 'auth/invalid-email':
          errorMsg.textContent = "Please enter a valid email address.";
          break;
        case 'auth/weak-password':
          errorMsg.textContent = "Your password is too weak. Use at least 8 characters.";
          break;
        default:
          errorMsg.textContent = "Could not create account. Please try again.";
          break;
      }
    } else {
      // Custom messages for the LOGIN page
      switch (errorCode) {
        case 'auth/invalid-credential':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
          errorMsg.textContent = "Incorrect email or password. Please try again.";
          break;
        case 'auth/user-disabled':
          errorMsg.textContent = "This account has been disabled.";
          break;
        default:
          errorMsg.textContent = "Login failed. Please check your connection.";
          break;
      }
    }
  }
});

// ================= GOOGLE AUTH =================
const googleProvider = new GoogleAuthProvider();
socialBtns[0]?.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, googleProvider);
    window.location.href = "Dashboard.html";
  } catch (err) {
    alert(err.message);
  }
});

// ================= FACEBOOK AUTH =================
const facebookProvider = new FacebookAuthProvider();
socialBtns[1]?.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, facebookProvider);
    window.location.href = "dashboard.html";
  } catch (err) {
    alert(err.message);
  }
});

// ================= VALIDATION FUNCTIONS =================
function getSignupFormErrors(firstname, lastname, email, password, repeatPassword) {
  const errors = [];
  if (!firstname.trim()) errors.push("First name is required");
  if (!lastname.trim()) errors.push("Last name is required");
  if (!email.trim()) errors.push("Email is required");
  if (!password) errors.push("Password is required");
  if (password !== repeatPassword) errors.push("Passwords do not match");
  return errors;
} 

toggleButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');
    const input = document.getElementById(targetId);
    if (!input) return;

    if (input.type === 'password') {
      input.type = 'text';
      btn.setAttribute('aria-label', 'Hide password');
      btn.textContent = '🙈'; // swap the icon or text
    } else {
      input.type = 'password';
      btn.setAttribute('aria-label', 'Show password');
      btn.textContent = '👁️';
    }
  });
});