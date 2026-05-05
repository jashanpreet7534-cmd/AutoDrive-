import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { auth } from "./firebase.js";

async function loginUser() {
  const email = document.getElementById("sp-login-email").value;
  const password = document.getElementById("sp-login-pass").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);

    const user = userCredential.user;

    localStorage.setItem("autodrive_user", JSON.stringify({
      email: user.email,
      name: user.displayName || "User"
    }));

    alert("Login Successful");
    location.reload();

  } catch (error) {
    alert(error.message);
  }
}
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { auth } from "./firebase.js";

async function registerUser() {
  const email = document.getElementById("sp-reg-email").value;
  const password = document.getElementById("sp-reg-pass").value;

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Registered Successfully");
  } catch (error) {
    alert(error.message);
  }
}