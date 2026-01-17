// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.8.1/firebase-app.js";

import {getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-auth.js"

import {getFirestore, setDoc, doc} from "https://www.gstatic.com/firebasejs/11.8.1/firebase-firestore.js"

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhhgqUrfQen72JL8jUAV41Ft1sn2nIMgc",
  authDomain: "mridgun-3c579.firebaseapp.com",
  projectId: "mridgun-3c579",
  storageBucket: "mridgun-3c579.firebasestorage.app",
  messagingSenderId: "142648629824",
  appId: "1:142648629824:web:7f8bd229f946eee9139da5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

function showmssg(mssg, divId){
    var mssgdiv = document.getElementById(divId);
    mssgdiv.innerText = mssg;
    mssgdiv.style.display = "block";
}

const signUp = document.getElementById("signupFB");
signUp.addEventListener('click', (event)=>{
    event.preventDefault();
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const name = document.getElementById("signup-name").value;

    const auth = getAuth();
    const db = getFirestore();
    createUserWithEmailAndPassword(auth, email, password).then((userCredentials) =>{
        const user = userCredentials.user;
        const userData = {
            email: email,
            name: name
        };
        showmssg('Account Created Successfully.', 'signupmssg');
        const docRef = doc(db, "users", user.uid);
        setDoc(docRef,userData)
        .then(()=>{
            window.location.href = "ex.html"
        })
        .catch((error)=>{
            console.error("error writing document", error);
        })
    })
    .catch((error)=>{
        const errorCode = error.code;
        if(errorCode == 'auth/email-already in use'){
            showmssg("Email Already Exists!", 'signupmssg');
        }
        else{
            showmssg("Unable to create user", "signupmssg");
        }
    })
})

//Login
const signin = document.getElementById("loginFB");
signin.addEventListener("click", (event)=>{
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const auth = getAuth();

    signInWithEmailAndPassword(auth, email, password)
    .then((userCredentials)=>{
        showmssg('Login is successful', 'loginmssg');
        const user = userCredentials.user;
        localStorage.setItem('loggedInUserId', user.uid)
        window.location.href = "ex.html";
    })
    .catch((error)=>{
        const errorCode = error.code;
        if(errorCode === 'auth/invalid-credentials'){
            showmssg('Incorrect Email or Password', 'loginmssg');
        }
        else{
            showmssg('Account does not exist.','loginmssg');
        }
    })
})