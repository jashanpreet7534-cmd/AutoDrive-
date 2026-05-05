import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { db } from "./firebase.js";

async function loadCars() {
  const querySnapshot = await getDocs(collection(db, "cars"));

  const cars = [];

  querySnapshot.forEach((doc) => {
    cars.push({ id: doc.id, ...doc.data() });
  });

  displayCars(cars);
}