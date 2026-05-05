import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "./firebase.js";

async function submitBooking(data) {
  try {
    await addDoc(collection(db, "bookings"), data);
    alert("Booking Successful");
  } catch (err) {
    alert("Booking Failed");
  }
}