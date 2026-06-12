function placeOrder() {
  alert("Order placed! Get ready to cook bed 🔥🛏️");
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  alert("Welcome back, " + username + "! Login successful.");
  return false;
}