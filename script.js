// Read DOM elements
const title = document.getElementById("title");
const message = document.getElementById("message");

const helloBtn = document.getElementById("helloBtn");
const colorBtn = document.getElementById("colorBtn");
const resetBtn = document.getElementById("resetBtn");

// Event Listener 1
helloBtn.addEventListener("click", function () {
    message.textContent = "Hello, welcome to JavaScript!";
});

// Event Listener 2
colorBtn.addEventListener("click", function () {
    title.style.color = "blue";
});

// Event Listener 3
resetBtn.addEventListener("click", function () {
    message.textContent = "Click a button below.";
    title.style.color = "black";
});