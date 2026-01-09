let cart = [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let chat = JSON.parse(localStorage.getItem("chat")) || [];

const cartEl = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const ordersEl = document.getElementById("orders");
const chatEl = document.getElementById("chat");
const chatMessages = document.getElementById("chatMessages");

document.getElementById("cartBtn").onclick = () => openCart();
document.getElementById("chatBtn").onclick = () => openChat();

function openCart() { cartEl.classList.remove("hidden"); renderCart(); }
function closeCart() { cartEl.classList.add("hidden"); }

function addToCart(name, price) {
  cart.push({ name, price });
  alert(name + " dodano do koszyka");
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(i => {
    total += i.price;
    cartItems.innerHTML += `<li>${i.name} - ${i.price} zł</li>`;
  });
  totalEl.innerText = "Razem: " + total + " zł";
}

function checkout() {
  const email = document.getElementById("email").value;
  if (!email) return alert("Podaj email");

  const order = {
    email,
    items: cart,
    date: new Date().toLocaleString()
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  const body = encodeURIComponent(
    `Nowe zamówienie:\nEmail: ${email}\n${JSON.stringify(cart,null,2)}`
  );
  window.location.href = `mailto:parowka2013@gmail.com?subject=Zamówienie&body=${body}`;

  cart = [];
  closeCart();
  renderOrders();
}

function renderOrders() {
  ordersEl.innerHTML = "";
  orders.forEach(o => {
    ordersEl.innerHTML += `<li>${o.date} | ${o.email}</li>`;
  });
}

function clearOrders() {
  localStorage.removeItem("orders");
  orders = [];
  renderOrders();
}

/* CHAT */
function openChat() { chatEl.classList.remove("hidden"); renderChat(); }
function closeChat() { chatEl.classList.add("hidden"); }

function sendMessage() {
  const input = document.getElementById("chatInput");
  if (!input.value) return;
  chat.push({ from: "Klient", text: input.value });
  chat.push({ from: "Sprzedawca", text: "Odpowiem wkrótce." });
  localStorage.setItem("chat", JSON.stringify(chat));
  input.value = "";
  renderChat();
}

function renderChat() {
  chatMessages.innerHTML = "";
  chat.forEach(m => {
    chatMessages.innerHTML += `<div><b>${m.from}:</b> ${m.text}</div>`;
  });
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

renderOrders();
renderChat();
