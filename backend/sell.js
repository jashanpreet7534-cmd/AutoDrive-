async function submitSell(data) {
  try {
    await addDoc(collection(db, "sell_requests"), data);
    alert("Sell request submitted");
  } catch (err) {
    alert("Error");
  }
}