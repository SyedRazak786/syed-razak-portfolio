// Firebase web config for this portfolio's contact form.
// NOTE: This is the same public client config already used in the
// syed-razak-portfolio repository. For extra safety, restrict this key
// to your site's domain in Google Cloud Console (API key restrictions).
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAsYJd5srsiepaqe8mmMqHMEhA5nC_ttjc",
  authDomain: "syed-razak-portfolio.firebaseapp.com",
  projectId: "syed-razak-portfolio",
  storageBucket: "syed-razak-portfolio.appspot.com",
  messagingSenderId: "835077281357",
  appId: "1:835077281357:web:78a18e1faea4f446f1ee04"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
