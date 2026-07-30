// Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    getAnalytics
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";


// Firebase Configuration

const firebaseConfig = {
    apiKey: "AIzaSyBCMB-bqdL0XJTQTzRFqBa8MknxQSKTI4U",
    authDomain: "priya-3c3c7.firebaseapp.com",
    projectId: "priya-3c3c7",
    storageBucket: "priya-3c3c7.firebasestorage.app",
    messagingSenderId: "294185144485",
    appId: "1:294185144485:web:5db0dc4339c6cdf0ebbd4c",
    measurementId: "G-3G2VHX78R6"
};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

const auth = getAuth(app);


// =======================
// Popup Elements
// =======================

const popup = document.getElementById("popup");

const popupTitle = document.querySelector(".popup-content h2");

const popupMessage = document.querySelector(".popup-content p");

const closePopup = document.getElementById("closePopup");


// Close Popup

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});


// =======================
// Register Form
// =======================

const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;

    // Use message or password field as password
    // Password must be minimum 6 characters

    const password = document.getElementById("message").value;

    try {

        await createUserWithEmailAndPassword(auth, email, password);

        popupTitle.innerHTML = "Success";

        popupMessage.innerHTML = "Successfully Registered";

        popup.style.display = "flex";

        form.reset();

    }

    catch(error){

        if(error.code === "auth/email-already-in-use"){

            popupTitle.innerHTML = "Already Registered";

            popupMessage.innerHTML = "This email is already registered.";

        }

        else if(error.code === "auth/weak-password"){

            popupTitle.innerHTML = "Weak Password";

            popupMessage.innerHTML = "Password must contain at least 6 characters.";

        }

        else if(error.code === "auth/invalid-email"){

            popupTitle.innerHTML = "Invalid Email";

            popupMessage.innerHTML = "Please enter a valid email address.";

        }

        else{

            popupTitle.innerHTML = "Error";

            popupMessage.innerHTML = error.message;

        }

        popup.style.display = "flex";

    }

});